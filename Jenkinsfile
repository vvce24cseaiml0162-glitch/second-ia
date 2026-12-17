pipeline {
    agent any

    stages {
        stage('SonarQube Scan') {
            steps {
                bat '''
                    docker run --rm --network="host" ^
                      -e SONAR_HOST_URL="http://localhost:9000" ^
                      -e SONAR_TOKEN="sqa_05683a18073e37a65a1996cf1f1eb46e76023aa8" ^
                      -v "%WORKSPACE%:/usr/src" ^
                      sonarsource/sonar-scanner-cli ^
                      -Dsonar.projectKey=second-ia ^
                      -Dsonar.projectName="second-ia" ^
                      -Dsonar.sources=. ^
                      -Dsonar.host.url=http://localhost:9000
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t second-ia:latest -t pruthvikv/second-ia:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKERHUB_USER', passwordVariable: 'DOCKERHUB_PASS')]) {
                    bat 'powershell -NoProfile -Command "$env:DOCKERHUB_PASS | docker login -u $env:DOCKERHUB_USER --password-stdin"'
                    bat 'docker push pruthvikv/second-ia:latest'
                }
            }
        }
    }
}
