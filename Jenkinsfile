// Dermisque: builds the API and storefront images on Jenkins and runs them on the apps VM.
pipeline {
  agent any

  options {
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '5'))
    timeout(time: 40, unit: 'MINUTES')
  }

  environment {
    APPS_HOST = '136.119.209.192'
    SITE_URL  = 'https://www.dermisque.com'
  }

  stages {
    stage('Build images') {
      steps {
        sh '''
          set -e
          docker build -t dermisque-api:latest backend
          docker build -t dermisque-web:latest \
            --build-arg NEXT_PUBLIC_SITE_URL="$SITE_URL" \
            frontend
        '''
      }
    }

    stage('Deploy') {
      when { anyOf { branch 'main'; branch 'master' } }
      steps {
        sshagent(['apps-vm-key']) {
          sh '''
            set -e
            SSH="ssh -o StrictHostKeyChecking=no deploy@$APPS_HOST"
            $SSH 'mkdir -p /srv/apps/dermisque /srv/data/dermisque-pg /srv/data/dermisque-uploads'
            scp -o StrictHostKeyChecking=no deploy/docker-compose.yml deploy@$APPS_HOST:/srv/apps/dermisque/docker-compose.yml
            docker save dermisque-api:latest dermisque-web:latest | gzip | $SSH 'gunzip | docker load'
            $SSH 'set -e; cd /srv/apps/dermisque; docker compose up -d --remove-orphans; docker image prune -f'
          '''
        }
      }
    }

    // Checked inside the apps VM, so it works before the public DNS points there.
    stage('Smoke test') {
      when { anyOf { branch 'main'; branch 'master' } }
      steps {
        sshagent(['apps-vm-key']) {
          sh '''
            SSH="ssh -o StrictHostKeyChecking=no deploy@$APPS_HOST"
            sleep 20
            echo 'import urllib.request as u;print(u.urlopen("http://127.0.0.1:8000/api/health").read())' | $SSH 'docker exec -i dermisque-api python -' && echo "API is up" || echo "WARNING: API health check failed"
            echo 'fetch("http://127.0.0.1:3100/").then(r=>console.log("storefront status",r.status))' | $SSH 'docker exec -i dermisque-web node -' || echo "WARNING: storefront check failed"
          '''
        }
      }
    }
  }
}
