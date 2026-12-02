pipeline {
    agent {
        docker {
            // Official Playwright image: Node + all browsers + system deps preinstalled.
            // Keep the tag in sync with @playwright/test in package-lock.json.
            image 'mcr.microsoft.com/playwright:v1.55.1-noble'
            args '-u root --ipc=host'
        }
    }

    parameters {
        choice(name: 'TEST_ENVIRONMENT', choices: ['develop', 'staging', 'production'], description: 'Pick a environment')
        choice(name: 'BROWSER', choices: ['chromium', 'webkit', 'firefox'], description: 'Pick a browser to run tests')
        string(name: 'BRANCH_NAME', defaultValue: 'develop', description: 'Branch to run')
        string(name: 'TEST_FILE', defaultValue: 'src/tests', description: 'Specific test file or folder')
    }

    environment {
        CI = 'true'
        NODE_ENV = "${params.TEST_ENVIRONMENT}"
    }

    options {
        timeout(time: 60, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/cuongnguyen261298/automation-playwright-dev.git', branch: "${params.BRANCH_NAME}"
            }
        }

        stage('Installing deps') {
            steps {
                // Browsers come with the image; this is a no-op unless versions drift.
                sh """
                    npm ci
                    npx playwright install ${params.BROWSER} chromium
                """
            }
        }

        stage('Running tests') {
            steps {
                // Failed tests mark the build UNSTABLE instead of hiding them as SUCCESS.
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    echo "Environment: ${params.TEST_ENVIRONMENT}"
                    sh """
                      npx playwright test ${params.TEST_FILE} -c ci.playwright.config.ts --project=${params.BROWSER} --project=api --workers=3
                    """
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, allure-results/**, test-results/**', allowEmptyArchive: true
        }
    }
}
