.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1213 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1213 demo

grafico:
	./bin/ara1213 grafico > assets/grafico.svg

serve:
	./bin/ara1213 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1213 grafico > /tmp/ara1213-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1213-grafico-check.svg
	./bin/ara1213 demo > /dev/null
	./bin/ara1213 plan exemplo/itens.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
