# Билд-контейнер
FROM node:18 as build

WORKDIR /app

# Копируем файлы package.json и package-lock.json
COPY package.json .
COPY package-lock.json .

# Устанавливаем зависимости
RUN npm install

# Копируем исходный код
COPY . .

# Выполняем сборку
RUN yarn build

# Запускаем проект 
CMD [ "node", "dist/src/main.js" ]