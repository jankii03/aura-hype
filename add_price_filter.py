#!/usr/bin/env python3
import os
import re
import glob

# Find all brand files
brand_files = glob.glob("src/routes/brands/*/index.tsx")

# Also update category pages
category_files = [
    "src/routes/cadenas.tsx",
    "src/routes/pulseras.tsx",
    "src/routes/perfumes.tsx",
]

all_files = brand_files + category_files

def update_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content

    # Pattern 1: Update filters state to add priceMax
    pattern1 = r'const \[filters, setFilters\] = useState\(\{\s*category: urlCategory as string \| null,\s*gender: null as string \| null,\s*calidad: null as string \| null,\s*tags: \[\] as string\[\],\s*\}\);'
    replacement1 = '''const [filters, setFilters] = useState({
\t\tcategory: urlCategory as string | null,
\t\tgender: null as string | null,
\t\tcalidad: null as string | null,
\t\tpriceMax: null as number | null,
\t\ttags: [] as string[],
\t});'''

    content = re.sub(pattern1, replacement1, content)

    # Pattern 2: Update useQuery to add priceMax filter
    pattern2 = r'\.\.\.\(filters\.calidad && \{ calidad: filters\.calidad \}\),\s*// Exclude Carteras products unless specifically filtering for them\s*\.\.\.\(!filters\.category && \{ excludeCategory: "Carteras" \}\),'
    replacement2 = '''...(filters.calidad && { calidad: filters.calidad }),
\t\t\t...(filters.priceMax !== null && { priceMax: filters.priceMax }),
\t\t\t// Exclude Carteras products unless specifically filtering for them
\t\t\t...(!filters.category && { excludeCategory: "Carteras" }),'''

    content = re.sub(pattern2, replacement2, content)

    # Pattern 3: Update hasActiveFilters to include priceMax
    pattern3 = r'const hasActiveFilters =\s*filters\.category !== null \|\|\s*filters\.gender !== null \|\|\s*filters\.calidad !== null \|\|\s*filters\.tags\.length > 0;'
    replacement3 = '''const hasActiveFilters =
\t\tfilters.category !== null ||
\t\tfilters.gender !== null ||
\t\tfilters.calidad !== null ||
\t\tfilters.priceMax !== null ||
\t\tfilters.tags.length > 0;'''

    content = re.sub(pattern3, replacement3, content)

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated: {filepath}")
    else:
        print(f"No changes: {filepath}")

# Update all files
for filepath in sorted(all_files):
    if os.path.exists(filepath):
        update_file(filepath)
    else:
        print(f"File not found: {filepath}")

print("\nAll files processed!")
