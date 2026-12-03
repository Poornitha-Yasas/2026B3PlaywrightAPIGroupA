pipeline {
  agent any

  triggers {
    githubPush()
    cron('H 2 * * *')
  }

  options {
    skipDefaultCheckout(true)
    timestamps()
    buildDiscarder(logRotator(numToKeepStr: '30'))
    timeout(time: 45, unit: 'MINUTES')
  }

  parameters {
    choice(name: 'TEST_SCOPE', choices: ['all', 'ui', 'api'], description: 'Test scope to run.')
    choice(name: 'RETRY_COUNT', choices: ['2', '1', '0'], description: 'Playwright retries for failed tests.')
  }

  environment {
    CI = 'true'
    TOKEN_PATH = 'auth/login'
    NODE_VERSION = '22.18.0'
    PATH = "${env.WORKSPACE}/.tools/node-v22.18.0-linux-x64/bin:${env.PATH}"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh '''
          set -eu
          mkdir -p .tools
          archive="node-v${NODE_VERSION}-linux-x64.tar.xz"
          curl -fsSLo ".tools/${archive}" "https://nodejs.org/dist/v${NODE_VERSION}/${archive}"
          curl -fsSLo .tools/SHASUMS256.txt "https://nodejs.org/dist/v${NODE_VERSION}/SHASUMS256.txt"
          grep "  ${archive}$" .tools/SHASUMS256.txt > .tools/node.sha256
          (cd .tools && sha256sum -c node.sha256)
          tar -xJf ".tools/${archive}" -C .tools
          rm ".tools/${archive}" .tools/SHASUMS256.txt .tools/node.sha256
        '''
        sh 'node --version && npm --version'
        sh 'npm ci'
        sh 'npx playwright install chromium'
      }
    }

    stage('Typecheck') {
      steps {
        sh 'npm run typecheck'
      }
    }

    stage('Test') {
      steps {
        sh 'npm run allure:clean'
        withCredentials([
          usernamePassword(
            credentialsId: 'playwright-test-account',
            usernameVariable: 'EMAIL',
            passwordVariable: 'PASSWORD'
          ),
          string(credentialsId: 'playwright-app-base-url', variable: 'APP_BASE_URL'),
          string(credentialsId: 'playwright-api-base-url', variable: 'BASE_URL')
        ]) {
          withEnv(["PLAYWRIGHT_RETRIES=${params.RETRY_COUNT}"]) {
            catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE', message: 'Playwright tests failed; see the published reports.') {
              script {
                if (params.TEST_SCOPE == 'ui') {
                  sh 'npm run test:ui'
                } else if (params.TEST_SCOPE == 'api') {
                  sh 'npm run test:api'
                } else {
                  sh 'npm test'
                }
              }
            }
          }
        }
      }
    }
  }

  post {
    always {
      script {
        def junitPattern = params.TEST_SCOPE == 'all'
          ? 'test-results/*-junit.xml'
          : "test-results/${params.TEST_SCOPE}-junit.xml"
        junit testResults: junitPattern, allowEmptyResults: true

        if (fileExists('allure-results')) {
          allure includeProperties: false, reportBuildPolicy: 'ALWAYS', results: [[path: 'allure-results']]
        } else {
          echo 'No Allure results were generated.'
        }

        def reports = params.TEST_SCOPE == 'all'
          ? 'allure-report/**, playwright-report/**, playwright-api-report/**, test-results/**'
          : "allure-report/**, ${params.TEST_SCOPE == 'ui' ? 'playwright-report/**' : 'playwright-api-report/**'}, test-results/**"
        archiveArtifacts artifacts: reports, allowEmptyArchive: true, fingerprint: true
      }
    }
  }
}
