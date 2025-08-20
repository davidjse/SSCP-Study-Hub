import os
import shutil

def copy_missing_files(v4_source, target_root):
    print(f"Copying missing files from {os.path.abspath(v4_source)} to {os.path.abspath(target_root)}")

    # Copy loader.js
    loader_path = os.path.join(v4_source, "data", "loader.js")
    if os.path.isfile(loader_path):
        target_loader_path = os.path.join(target_root, "data", "loader.js")
        shutil.copy2(loader_path, target_loader_path)
        print(f"Copied {loader_path} to {target_loader_path}")

    # Copy domain.controller.js and domain.view.js (giả định trong pages/)
    for file_name in ["domain.controller.js", "domain.view.js"]:
        src_path = os.path.join(v4_source, "pages", file_name)
        if os.path.isfile(src_path):
            target_path = os.path.join(target_root, "pages", file_name)
            shutil.copy2(src_path, target_path)
            print(f"Copied {src_path} to {target_path}")
        else:
            print(f"Warning: {file_name} not found in {v4_source}/pages/")

    # Copy CSS from styles_split
    styles_dir = os.path.join(target_root, "styles")
    split_dir = os.path.join(v4_source, "styles_split")
    if os.path.exists(split_dir):
        for file_name in ["base.css", "layout.css", "domain.css"]:
            src_path = os.path.join(split_dir, file_name)
            if os.path.isfile(src_path):
                target_path = os.path.join(styles_dir, file_name)
                shutil.copy2(src_path, target_path)
                print(f"Copied {src_path} to {target_path}")
            else:
                print(f"Warning: {file_name} not found in {split_dir}")

if __name__ == "__main__":
    v4_source = "SSCP-Study-Hub-v4"
    target_dir = "SSCP-Study-Hub"
    if os.path.exists(target_dir):
        copy_missing_files(v4_source, target_dir)
        print(f"Đã bổ sung file thành công vào {os.path.abspath(target_dir)}")
    else:
        print(f"Error: Target directory {target_dir} not found")