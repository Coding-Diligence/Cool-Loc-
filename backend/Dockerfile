FROM php:8.2-fpm as build

WORKDIR /var/www/html

RUN apt-get update && apt-get install -y \
    libfreetype6-dev \
    libjpeg62-turbo-dev \
    libpng-dev \
    libwebp-dev \
    libzip-dev \
    zip \
    unzip \
    && docker-php-ext-configure gd --with-freetype --with-jpeg --with-webp \
    && docker-php-ext-install -j$(nproc) gd \
    && docker-php-ext-install pdo_mysql zip

COPY . .

FROM nginx:alpine

COPY --from=build /var/www/html /var/www/html

COPY nginx.conf /etc/nginx/nginx.conf

COPY www.conf /usr/local/etc/php-fpm.d/www.conf

EXPOSE 8080

CMD ["sh", "-c", "php-fpm -D && nginx -g 'daemon off;'"]
