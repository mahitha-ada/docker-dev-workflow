# Docker Development Workflow Demo

[Cite this work](#citation) · [Report a reproduction](https://github.com/mahitha-ada/docker-dev-workflow/issues/new?template=reproduction.yml) · [Related projects](#related-projects)

A comprehensive demonstration of advanced Docker development workflows for teams. This repository accompanies the article "Docker for Development Teams: Beyond the Basics" and provides a working example of the concepts discussed.

## Features

- Multi-stage Docker configuration (development, testing, production)
- Hot reloading with Nodemon
- VS Code debugging integration
- PostgreSQL database with sample data
- Redis caching for API responses
- Standardized team commands via Makefile
- Frontend interface for testing functionality

## Prerequisites

- Docker and Docker Compose
- Node.js (optional, for local development without Docker)
- VS Code (optional, for debugging features)

## Getting Started

1. Clone this repository:

   ```bash
   git clone https://github.com/mahitha-ada/docker-dev-workflow.git
   cd docker-dev-workflow
   ```

2. Start the development environment:

   ```bash
   docker-compose up -d
   ```

3. Access the application:

- Open <http://localhost:3000> in your browser
- You should see the Docker Development Workflow Demo page

4. Test the functionality:

- Click "Fetch Users" to retrieve data from PostgreSQL with Redis caching
- Click "Compute Fibonacci" to test CPU-intensive operations
- Click "Health Check" to verify the application is responding

5. Try hot reloading:

- Open `src/index.js` in your editor
- Modify the root route message (around line 30) :

  ```bash
  app.get('/', (req, res) => {
    res.send('Docker Development Workflow Demo - Modified by YOU!');
  });
  ```

- Save the file and refresh your browser - changes appear without restarting!

## Troubleshooting

If you encounter any issues:

1. **Check container status**:

   ```bash
   docker-compose ps
   ```

2. **View logs**:

   ```bash
   docker-compose logs
   ```

3. **Reset everything**:

   ```bash
   docker-compose down -v
   docker-compose up -d
   ```

4. **Redis connection issues**:
   If Redis fails to start, try using a different image tag:

- Edit docker-compose.yml
- Change `image: redis:6` to `image: redis:alpine`
- Run `docker-compose up -d` again

5. **Database initialization**:
   If the users don't appear when clicking "Fetch Users":

   ```bash
    docker-compose exec db psql -U devuser -d devdb -c "SELECT * FROM users;"
   ```

If empty, reset volumes with `docker-compose down -v` and start again.

## Understanding the Architecture

This demo implements a three-tier application:

1. **Frontend**: Simple HTML/CSS/JavaScript in the `public` directory
2. **Backend API**: Node.js/Express application in the `src` directory
3. **Data Layer**: PostgreSQL database and Redis cache

The Docker configuration demonstrates:

- **Development Environment**: Optimized for fast feedback with hot reloading
- **Production Environment**: Multi-stage build for minimal image size and security

## Project Structure

- `src/index.js`: Main application code
- `public/index.html`: Frontend interface
- `public/app.js`: Frontend JavaScript
- `Dockerfile.dev`: Development container configuration
- `Dockerfile.prod`: Production container with multi-stage build
- `docker-compose.yml`: Multi-container orchestration
- `nodemon.json`: Hot reloading configuration
- `init-scripts/`: Database initialization
- `.vscode/`: VS Code debugging configuration
- `Makefile`: Standardized team commands

## Using the Makefile

For convenience, use these commands:

- `make up`: Start all containers
- `make down`: Stop all containers
- `make logs`: View container logs
- `make restart`: Restart containers
- `make shell`: Open a shell in the app container
- `make clean`: Remove containers and volumes

## Exploring Further

1. **Try debugging**:

- In VS Code, install the Docker extension
- Set a breakpoint in `src/index.js`
- Use the "Attach to Docker" debug configuration
- Trigger the breakpoint by accessing an endpoint

2. **Experiment with scaling**:

   ```bash
    docker-compose up -d --scale app=3
   ```

(Note: This requires modifying port mappings in docker-compose.yml)

3. **Build for production**:

   ```bash
   docker build -t docker-dev-workflow:prod -f Dockerfile.prod .
   docker run -p 8080:3000 docker-dev-workflow:prod
   ```

## Check the development loop

On an isolated development machine, run `docker compose up -d` and check `curl http://localhost:3000/health`. Edit a response in `src/index.js`, follow `docker compose logs -f app` and confirm Nodemon reloads the app. Restore the edit after the check. The Compose file publishes debugging, database and cache ports and uses development credentials.

## License

[MIT](LICENSE)

## Citation

[Software v1.0.1](https://github.com/mahitha-ada/docker-dev-workflow/releases/tag/v1.0.1) is maintained by [@mahitha-ada](https://github.com/mahitha-ada). Use the software entry in [citation.bib](citation.bib) and record the exact revision used. [Citation File Format metadata](CITATION.cff).

Related reading by Mahitha Adapa in The Data Scientist — [Docker for Development Teams: Beyond the Basics](https://thedatascientist.com/docker-for-development-teams-beyond-the-basics/).

## Related projects

- [Micronaut Kafka Streams demo and chaos engineering benchmark](https://github.com/mahitha-ada/kafka-streams)
- [Docker multi-stage builds for Go, Node.js, Python and Java](https://github.com/mahitha-ada/docker-multistage-builds)
- [Docker performance comparison with Node.js and Apache JMeter](https://github.com/mahitha-ada/docker-performance-optimization)
