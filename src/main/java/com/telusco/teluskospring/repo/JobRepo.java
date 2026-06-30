package com.telusco.teluskospring.repo;



import com.telusco.teluskospring.model.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository
public interface JobRepo extends JpaRepository<JobPost, Integer> {



    //for without database

//    List<JobPost> jobs = new ArrayList<>(Arrays.asList(
//
//            new JobPost(
//                    101,
//                    "Java Developer",
//                    "Develop and maintain Spring Boot applications.",
//                    2,
//                    Arrays.asList("Java", "Spring Boot", "MySQL", "Hibernate")
//            ),
//
//            new JobPost(
//                    102,
//                    "Frontend Developer",
//                    "Build responsive user interfaces using React.",
//                    1,
//                    Arrays.asList("HTML", "CSS", "JavaScript", "React")
//            ),
//
//            new JobPost(
//                    103,
//                    "Full Stack Developer",
//                    "Work on both frontend and backend modules.",
//                    3,
//                    Arrays.asList("Java", "Spring Boot", "React", "MySQL")
//            ),
//
//            new JobPost(
//                    104,
//                    "Python Developer",
//                    "Develop APIs and automation scripts.",
//                    2,
//                    Arrays.asList("Python", "Django", "PostgreSQL")
//            ),
//
//            new JobPost(
//                    105,
//                    "DevOps Engineer",
//                    "Manage CI/CD pipelines and cloud infrastructure.",
//                    4,
//                    Arrays.asList("AWS", "Docker", "Kubernetes", "Jenkins")
//            )
//
//    ));
//
//    public List<JobPost> getAllJobs() {
//        return jobs;
//    }
//    public void addJob(JobPost job) {
//        jobs.add(job);
//    }
//
//    public void updateJob(JobPost jobPost) {
//        for (JobPost job : jobs) {
//            if(job.getPostId() == jobPost.getPostId()){
//                job.setPostId(jobPost.getPostId());
//                job.setJobDesc(jobPost.getJobDesc());
//                job.setJobTechStack(jobPost.getJobTechStack());
//                job.setReqExp(jobPost.getReqExp());
//                job.setJobProfile(jobPost.getJobProfile());
//            }
//        }
//    }
//
//    public void deleteJob(int id) {
//        jobs.removeIf(job -> job.getPostId() == id);
//    }

    List<JobPost> findByJobProfileContainingOrJobDescContaining(String jobProfile, String jobDesc);
}
