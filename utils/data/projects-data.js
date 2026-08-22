export const projectsData = [
    {
        id: 1,
        name: 'Salary Tax Calculator App on AWS EKS with CICD',
        description: "Deployed a production-grade Salary Tax Calculator on AWS EKS using Terraform, Kubernetes, and GitHub Actions. Implemented HPA, ALB with ACM TLS, private RDS MySQL, Secrets Manager with IRSA, and a GitOps pipeline using ECR and Kustomize with automated rollouts and rollback handling.",
        tools: [
            'AWS EKS', 'Terraform', 'GitHub Actions', 'Kustomize', 'Docker', 'ECR', 'ALB', 'RDS MySQL', 'Secrets Manager', 'VPC', 'IAM', 'ACM', 'CloudWatch'
        ],
        code: '',
        role: 'Cloud Engineer',
        demo: '',
    },
    {
        id: 2,
        name: 'Emergency Alert Platform on AWS with CICD',
        description: "Built a fault-tolerant emergency alert platform on AWS using ECS Fargate, DynamoDB Global Tables, Cognito, and Step Functions. Implemented automated alert retries, failure handling, disaster recovery, and CI/CD with Terraform, CodePipeline, and CodeBuild.",
        tools: ['AWS ECS Fargate', 'ECR', 'ALB', 'CloudFront', 'Route 53', 'ACM', 'Cognito', 'DynamoDB', 'Step Functions', 'S3', 'SNS', 'SQS', 'CloudWatch', 'CloudTrail', 'Terraform', 'CodePipeline', 'VPC', 'IAM'],
        code: '',
        role: 'Cloud Engineer',
        demo: '',
    },
    {
        id: 3,
        name: 'End-to-End DevSecOps Pipeline Implementation',
        description: "Built an end-to-end DevSecOps pipeline using GitLab CI and Argo CD, deploying an e-commerce app on a Kubernetes (Kind) cluster. Automated image build, scan (AWS ECR), and GitOps-based deployment, with Ingress, HPA scaling, Helm setup, IAM-secured access, and monitoring via Prometheus and Grafana.",
        tools: ['GitLab CI', 'Argo CD', 'Kubernetes (Kind)', 'Docker', 'AWS ECR', 'Helm', 'Prometheus', 'Grafana', 'AWS IAM', 'AWS EC2'],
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