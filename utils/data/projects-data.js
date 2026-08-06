export const projectsData = [
    {
        id: 1,
        name: 'Node.js Todo App Deployment with CI/CD',
        description: "Built and deployed a Node.js Todo application using Docker and Docker Compose, integrated with a GitLab CI/CD pipeline. Automated build, test, image push to Docker Hub, and deployment to AWS EC2, demonstrating a complete continuous integration and delivery workflow.",
        tools: ['Node.js', 'Docker', 'Docker Compose', 'GitLab CI/CD', 'AWS EC2', 'Linux'],
        code: '',
        role: 'DevOps Engineer',
        demo: '',
    },
    {
        id: 2,
        name: 'Flask App Deployment on AWS ECS',
        description: "Containerized a Flask application using Docker and pushed it to AWS ECR for version management. Deployed it on an ECS cluster with task definitions and auto-scaling to handle load efficiently, while using CloudWatch for monitoring. This project demonstrates a transition from manual EC2 deployment to a scalable, managed ECS-based architecture.",
        tools: ['Docker', 'AWS ECS', 'ECR', 'CloudWatch', 'IAM', 'EC2', 'Linux', 'Git'],
        code: '',
        role: 'DevOps Engineer',
        demo: '',
    },
    {
        id: 3,
        name: 'End-to-End DevSecOps Pipeline Implementation',
        description: "Built an end-to-end DevSecOps pipeline using GitLab CI and Argo CD, deploying an e-commerce app on a Kubernetes (Kind) cluster. Automated image build, scan (AWS ECR), and GitOps-based deployment, with Ingress, HPA scaling, Helm setup, IAM-secured access, and monitoring via Prometheus and Grafana.",
        tools: ['GitLab CI/CD', 'Argo CD', 'Kubernetes (Kind)', 'Docker', 'AWS ECR', 'Helm', 'Prometheus', 'Grafana', 'AWS IAM', 'AWS EC2'],
        code: '',
        role: 'DevOps Engineer',
        demo: '',
    }
];


// Do not remove any property.
// Leave it blank instead as shown below

// {
//     id: 1,
//     name: '',
//     description: "",
//     tools: [],
//     role: '',
//     code: '',
//     demo: '',
// },