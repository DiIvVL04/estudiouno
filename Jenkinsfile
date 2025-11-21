pipeline {
    agent any

    stages {
        //para servicios
        stage('Parando los servicios'){
            steps {
                bat '''
                docker compose -p estudiouno down || exit /b 0
            '''
            }
        }

        //eliminar imagenes creadas para el proyecto
        stage('Eliminando imagenes'){
            steps{
                bat '''
                for /f "tokens=*" %%i in ('docker images --filter "label=com.docker.compose.project=estudiouno" -q') do (
                        docker rmi -f %%i
                    )
                    if errorlevel 1 (
                        echo No hay imagenes por eliminar
                    ) else (
                        echo Imagenes eliminadas correctamente
                    )    
            '''
            }
        }

        //recurso scm en el job -> repositorio
        stage('Obteniendo Actualizacion del Repositorio'){
            steps {
                checkout scm
            }
        }

        //construir imagenes - levantar servicios
        stage('Construyendo y levantando servicios'){
            steps {
                bat '''
                docker compose up --build -d
            '''
            }
        }
    }

    post {
        success {
            echo 'Despliegue completado exitosamente'
        }

        failure {
            echo 'El despliegue ha fallado'
        }

        always {
            echo 'Proceso de despliegue finalizado'
        }
    }
}