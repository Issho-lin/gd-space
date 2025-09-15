FROM nginx:1.18.0
COPY dist /usr/share/nginx/dist
COPY zutai /usr/share/nginx/zutai
COPY nginx.conf /etc/nginx/nginx.conf
# RUN chown -R nginx:nginx /usr/share/nginx/dist