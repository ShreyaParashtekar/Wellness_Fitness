FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY Joivora.Wellness.sln ./
COPY src/Joivora.Wellness.Domain/Joivora.Wellness.Domain.csproj src/Joivora.Wellness.Domain/
COPY src/Joivora.Wellness.Application/Joivora.Wellness.Application.csproj src/Joivora.Wellness.Application/
COPY src/Joivora.Wellness.Infrastructure/Joivora.Wellness.Infrastructure.csproj src/Joivora.Wellness.Infrastructure/
COPY src/Joivora.Wellness.Api/Joivora.Wellness.Api.csproj src/Joivora.Wellness.Api/
COPY tests/Joivora.Wellness.Tests/Joivora.Wellness.Tests.csproj tests/Joivora.Wellness.Tests/

RUN dotnet restore

COPY . .
RUN dotnet publish src/Joivora.Wellness.Api/Joivora.Wellness.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN useradd -m appuser && chown -R appuser /app
USER appuser

COPY --from=build /app/publish .
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD curl -fsS http://localhost:8080/health || exit 1

ENTRYPOINT ["dotnet", "Joivora.Wellness.Api.dll"]
