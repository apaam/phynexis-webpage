.PHONY: dev build serve doxygen pdf install clean check-python-api-md-tables typecheck sync-products check-products check-changelog check-docs-i18n check ci sync-katex

PY ?= $(shell test -x .venv/bin/python && echo .venv/bin/python || echo python3)

install:
	npm install

dev:
	npm run dev

build:
	npm run build

serve: build
	npm run serve

typecheck:
	npm run typecheck

sync-products:
	$(PY) scripts/sync_products.py
	$(PY) scripts/sync_skills.py

sync-skills:
	$(PY) scripts/sync_skills.py

check-products:
	$(PY) scripts/check_product_data.py

check-changelog:
	$(PY) scripts/check_public_changelog.py

check-docs-i18n:
	$(PY) scripts/check_docs_i18n.py

check: check-products check-changelog check-docs-i18n typecheck build

ci: check

sync-katex:
	cp node_modules/katex/dist/katex.min.css static/assets/katex/katex.min.css
	rm -rf static/assets/katex/fonts
	cp -R node_modules/katex/dist/fonts static/assets/katex/fonts

doxygen:
	rm -rf static/doxygen
	doxygen Doxyfile

pdf:
	python3 scripts/export-docs-pdf.py
	python3 scripts/export-python-api-pdf.py

check-python-api-md-tables:
	python3 scripts/check-python-api-md-tables.py

clean:
	rm -rf .docusaurus build node_modules static/doxygen
