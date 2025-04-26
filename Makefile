.PHONY: up down build test lint clean

up:
	docker-compose up -d

down:
	docker-compose down

build:
	docker-compose build

test:
	docker-compose run --rm app npm test

lint:
	docker-compose run --rm app npm run lint

clean:
	docker-compose down -v
	rm -rf node_modules

logs:
	docker-compose logs -f

restart:
	docker-compose restart

shell:
	docker-compose exec app /bin/bash
