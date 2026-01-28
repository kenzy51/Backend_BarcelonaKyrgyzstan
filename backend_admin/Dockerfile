# Билд-контейнер
FROM node:18 as build

WORKDIR /app

# Копируем package.json и yarn.lock в контейнер
COPY package.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем исходный код
COPY . .

# Выполняем сборку
RUN npm run build 

# Запускаем проект 
CMD [ "node", "dist/src/main.js" ]
