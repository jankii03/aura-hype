#!/usr/bin/env python3
import os
import re

# List of brand files to update
brand_files = [
    "src/routes/brands/nike/index.tsx",
    "src/routes/brands/jordan/index.tsx",
    "src/routes/brands/asics/index.tsx",
    "src/routes/brands/new-balance/index.tsx",
    "src/routes/brands/louis-vuitton/index.tsx",
    "src/routes/brands/amiri/index.tsx",
    "src/routes/brands/balenciaga/index.tsx",
    "src/routes/brands/bape/index.tsx",
    "src/routes/brands/dior/index.tsx",
    "src/routes/brands/dolce-gabbana/index.tsx",
    "src/routes/brands/gucci/index.tsx",
    "src/routes/brands/prada/index.tsx",
    "src/routes/brands/correas/index.tsx",
]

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

    # Pattern 1: Update filters state to add calidad
    pattern1 = r'const \[filters, setFilters\] = useState\(\{\s*category: urlCategory as string \| null,\s*gender: null as string \| null,\s*tags: \[\] as string\[\],\s*\}\);'
    replacement1 = '''const [filters, setFilters] = useState({
\t\tcategory: urlCategory as string | null,
\t\tgender: null as string | null,
\t\tcalidad: null as string | null,
\t\ttags: [] as string[],
\t});'''

    content = re.sub(pattern1, replacement1, content)

    # Pattern 2: Update useQuery to add calidad filter
    pattern2 = r'\.\.\.\(filters\.tags\.length > 0 && \{ tags: filters\.tags \}\),\s*// Exclude Carteras products unless specifically filtering for them\s*\.\.\.\(!filters\.category && \{ excludeCategory: "Carteras" \}\),'
    replacement2 = '''...(filters.tags.length > 0 && { tags: filters.tags }),
\t\t\t...(filters.calidad && { calidad: filters.calidad }),
\t\t\t// Exclude Carteras products unless specifically filtering for them
\t\t\t...(!filters.category && { excludeCategory: "Carteras" }),'''

    content = re.sub(pattern2, replacement2, content)

    # Pattern 3: Update hasActiveFilters to include calidad
    pattern3 = r'const hasActiveFilters =\s*filters\.category !== null \|\|\s*filters\.gender !== null \|\|\s*filters\.tags\.length > 0;'
    replacement3 = '''const hasActiveFilters =
\t\tfilters.category !== null ||
\t\tfilters.gender !== null ||
\t\tfilters.calidad !== null ||
\t\tfilters.tags.length > 0;'''

    content = re.sub(pattern3, replacement3, content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Updated: {filepath}")

# Update all files
for filepath in all_files:
    if os.path.exists(filepath):
        update_file(filepath)
    else:
        print(f"File not found: {filepath}")

print("\nAll files updated successfully!")
