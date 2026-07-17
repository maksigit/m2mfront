# Dockerfile

# base image
FROM node:14-buster

# create & set working directory
RUN mkdir -p /usr/src
WORKDIR /usr/src

# copy source files
COPY . /usr/src

# install dependencies
RUN npm install
RUN npm install -g next
RUN npm install -g pm2

# start app
ENV NODE_ENV production
RUN npm run build
EXPOSE 3001
CMD pm2-runtime start npm --name "next" -- start
