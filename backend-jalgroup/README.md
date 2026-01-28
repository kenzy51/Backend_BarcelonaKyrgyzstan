## Dependencies

List of required dependencies:

- Node.js ^18.16.0
- Redis ^6.2.0
- PostgreSQL

## Web application deployment

1. Move to project directory:

```
cd backend
```

2. Switch node version to ^18.16.0 (using nvm)

```
brew install nvm

nvm install 18.16.0

nvm use 18.16.0
```

3. Download dependencies

```
npm ci
```

4. Create local database (for Mac OS):

```
brew services start postgresql

psql postgres -U postgres

CREATE DATABASE barca;

\q
```

5.  Install and start Redis

``` 
brew install redis 

brew services start redis
```

6. Create new .env file (optional):

```
cp .example.env .env``
```

7. Run migrations:

```
npm run migration:run
```

8. Start application in dev-mode:

```
npm run start:dev
```
