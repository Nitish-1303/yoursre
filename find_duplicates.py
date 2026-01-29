import os
import hashlib
from collections import defaultdict

def get_file_hash(file_path):
    hash_md5 = hashlib.md5()
    with open(file_path, "rb") as f:
        for chunk in iter(lambda: f.read(4096), b""):
            hash_md5.update(chunk)
    return hash_md5.hexdigest()

def find_duplicates(root_dir):
    hashes = defaultdict(list)
    exclude_dirs = {'.git', 'node_modules', 'dist', '.vscode', '.gemini'}
    
    for root, dirs, files in os.walk(root_dir):
        # Modify dirs in-place to skip excluded directories
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        
        for filename in files:
            # Skip the script itself
            if filename == 'find_duplicates.py':
                continue
            
            full_path = os.path.join(root, filename)
            try:
                f_hash = get_file_hash(full_path)
                hashes[f_hash].append(full_path)
            except (OSError, IOError) as e:
                print(f"Error reading {full_path}: {e}")
                
    return {h: paths for h, paths in hashes.items() if len(paths) > 1}

if __name__ == "__main__":
    root = os.getcwd()
    duplicates = find_duplicates(root)
    
    if not duplicates:
        print("No duplicate files found.")
    else:
        print(f"Found {len(duplicates)} sets of duplicate files:")
        for h, paths in duplicates.items():
            print(f"\nHash: {h}")
            for p in paths:
                print(f"  - {p}")
