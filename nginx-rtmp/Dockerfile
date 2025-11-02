# Build from official Nginx Alpine image
FROM nginx:alpine

# Install build tools and dependencies
RUN apk add --no-cache git build-base pcre-dev zlib-dev openssl-dev ffmpeg

# Clone RTMP module
RUN git clone https://github.com/arut/nginx-rtmp-module.git /tmp/rtmp

# Build Nginx with RTMP module
RUN cd /tmp/rtmp && \
    nginxVersion=$(nginx -v 2>&1 | cut -d '/' -f2) && \
    wget http://nginx.org/download/nginx-${nginxVersion}.tar.gz -O /tmp/nginx.tar.gz && \
    cd /tmp && \
    tar zxvf nginx.tar.gz && \
    cd nginx-${nginxVersion} && \
    ./configure --with-http_ssl_module --add-module=/tmp/rtmp && \
    make && make install

# Copy your nginx.conf into container
COPY nginx.conf /usr/local/nginx/conf/nginx.conf

# Create hls directory
RUN mkdir -p /hls

# Expose ports
EXPOSE 1935 8080

# Start Nginx in foreground
CMD ["/usr/local/nginx/sbin/nginx", "-g", "daemon off;"]
