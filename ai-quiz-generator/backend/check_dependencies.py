"""
Dependency checker and auto-installer for backend
"""
import subprocess
import sys

def check_and_install():
    """Check if all dependencies are installed, install if missing"""
    print("Checking dependencies...")
    
    required_packages = [
        'flask',
        'flask-cors',
        'transformers',
        'torch',
        'PyPDF2',
        'python-docx',
        'python-pptx',
        'python-dotenv',
        'werkzeug'
    ]
    
    missing = []
    
    for package in required_packages:
        try:
            __import__(package.replace('-', '_'))
            print(f"  [OK] {package}")
        except ImportError:
            print(f"  [MISSING] {package}")
            missing.append(package)
    
    if missing:
        print(f"\nInstalling {len(missing)} missing packages...")
        try:
            subprocess.check_call([sys.executable, '-m', 'pip', 'install'] + missing)
            print("\nAll dependencies installed successfully!")
            return True
        except subprocess.CalledProcessError:
            print("\nError installing dependencies. Please run manually:")
            print(f"  pip install {' '.join(missing)}")
            return False
    else:
        print("\nAll dependencies are installed!")
        return True

if __name__ == '__main__':
    check_and_install()
