git clone https://github.com/johnmorrisdotca/dotastra.git
cd dotastra
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
pnpm install
pnpm build
pnpm check
