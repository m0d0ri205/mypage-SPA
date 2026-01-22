FROM denoland/deno:1.36.4

WORKDIR /app

# Copy dependency files
COPY deno.json .
COPY dev.ts .
COPY main.ts .
COPY fresh.config.ts .

# Copy source files
COPY routes/ routes/
COPY islands/ islands/
COPY static/ static/
COPY papers/ papers/

# Cache dependencies
RUN deno cache main.ts

# Generate fresh manifest
RUN deno run -A dev.ts build

EXPOSE 8000

CMD ["run", "-A", "main.ts"]
