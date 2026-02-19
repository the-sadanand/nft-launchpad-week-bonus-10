# ---------- BASE ----------
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install

# ---------- HARDHAT NODE ----------
FROM base AS contracts
WORKDIR /app
COPY . .
EXPOSE 8545
CMD ["npx", "hardhat", "node", "--hostname", "0.0.0.0"]

# ---------- FRONTEND BUILD ----------
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend .
RUN npm run build

# ---------- FRONTEND PROD ----------
FROM node:20-alpine AS frontend
WORKDIR /app/frontend
COPY --from=frontend-build /app/frontend ./
EXPOSE 3000
CMD ["npm", "start"]
