# Multi-stage Dockerfile for TechCorp API (.NET 9)

# 1) Build stage
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY TechCorpApi.csproj ./
RUN dotnet restore "TechCorpApi.csproj"

# Copy the rest of the source
COPY . .

# Publish as framework-dependent
RUN dotnet publish "TechCorpApi.csproj" -c Release -o /app/publish


# 2) Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app

ENV ASPNETCORE_URLS=http://0.0.0.0:8080 \
    DOTNET_RUNNING_IN_CONTAINER=true \
    DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=false \
    ASPNETCORE_ENVIRONMENT=Production

EXPOSE 8080

COPY --from=build /app/publish .

# Optional: timezone/icu for proper globalization
RUN apt-get update \
    && apt-get install -y --no-install-recommends tzdata locales \
    && rm -rf /var/lib/apt/lists/*

ENTRYPOINT ["dotnet", "TechCorpApi.dll"]
