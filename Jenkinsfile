pipeline {
    agent any

    stages {
        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'sonarqubeScannerInstallation'
                    withSonarQubeEnv('sonarqubeInstallation') {
                        sh """
                            ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=binary_file_reset \
                            -Dsonar.projectName=binary_file_reset \
                            -Dsonar.sources=.
                        """
                    }
                }
            }
        }
    }
}