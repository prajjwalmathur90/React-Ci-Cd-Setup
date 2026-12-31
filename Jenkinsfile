pipeline {
    agent any
    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage("Clean up code") {
            steps {
                cleanWs()
            }
        }

        stage("Checking without SCM") {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            agent {
                docker {
                    image 'node:26-alpine'
                    args '-u root'
                    reuseNode true
                }
            }

            steps {
                sh '''
                    ls -l
                    node --version
                    npm --version
                    npm install
                    npm run build
                    ls -l
                '''
            }
        }

        stage('Test') {
            agent {
                docker {
                    image 'node:26-alpine'
                    args '-u root'
                    reuseNode true
                }
            }

            steps {
                sh '''
                    npm run test
                '''
            }
        }
    }
}
