# Step 1: Java 17 base image
FROM eclipse-temurin:17-jdk-alpine

# Step 2: Working directory
WORKDIR /app

# Step 3: jar file copy karo
COPY target/*.jar app.jar

# Step 4: App run karo
ENTRYPOINT ["java", "-jar", "app.jar"]