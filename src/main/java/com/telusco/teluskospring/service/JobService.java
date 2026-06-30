package com.telusco.teluskospring.service;



import com.telusco.teluskospring.model.JobPost;
import com.telusco.teluskospring.repo.JobRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepo repo;
    public void addJob(JobPost jobPost) {
        repo.save(jobPost);


    }
    public List<JobPost> getAllJobs(){
        return repo.findAll();

    }

    public JobPost getJob(int id) {
        return repo.findById(id).orElse(new JobPost());

    }

    public void updateJob(JobPost jobPost) {
        repo.save(jobPost);
    }

    public void deleteJob(int id) {
        repo.deleteById(id);
    }

    public void load() {
        List<JobPost> jobs = new ArrayList<>(Arrays.asList(

                new JobPost(
                        101,
                        "Java Developer",
                        "Develop and maintain Spring Boot applications.",
                        2,
                        Arrays.asList("Java", "Spring Boot", "MySQL", "Hibernate")
                ),

                new JobPost(
                        102,
                        "Frontend Developer",
                        "Build responsive user interfaces using React.",
                        1,
                        Arrays.asList("HTML", "CSS", "JavaScript", "React")
                ),

                new JobPost(
                        103,
                        "Full Stack Developer",
                        "Work on both frontend and backend modules.",
                        3,
                        Arrays.asList("Java", "Spring Boot", "React", "MySQL")
                ),

                new JobPost(
                        104,
                        "Python Developer",
                        "Develop APIs and automation scripts.",
                        2,
                        Arrays.asList("Python", "Django", "PostgreSQL")
                ),

                new JobPost(
                        105,
                        "DevOps Engineer",
                        "Manage CI/CD pipelines and cloud infrastructure.",
                        4,
                        Arrays.asList("AWS", "Docker", "Kubernetes", "Jenkins")
                )

        ));

        repo.saveAll(jobs);



    }


    public List<JobPost> search(String keyword) {
        return repo.findByJobProfileContainingOrJobDescContaining(keyword,keyword);

    }
}
