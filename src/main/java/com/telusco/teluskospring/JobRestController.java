package com.telusco.teluskospring;


import com.telusco.teluskospring.model.JobPost;
import com.telusco.teluskospring.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class JobRestController {

    @Autowired
    private JobService jobService;


    @GetMapping(path="/jobs",produces = {"application/xml","application/json"})
    @ResponseBody
    public List<JobPost> getAllJobs(){
        return jobService.getAllJobs();


    }

    @PostMapping("/jobs")
    public void addJob(@RequestBody JobPost jobPost){
        jobService.addJob(jobPost);
    }


    @PutMapping("/jobs")
    public JobPost updateJob(@RequestBody JobPost jobPost){
        jobService.updateJob(jobPost);
        return jobPost;
    }

    @DeleteMapping("/jobs/{id}")
    public String deleteJob(@PathVariable int id){
        jobService.deleteJob(id);
        return "success";
    }

    @GetMapping("load")
    public String load(){
        jobService.load();
        return "success";
    }

    @GetMapping("jobs/keyword/{Keyword}")
    public List<JobPost> searchByKeyword(@PathVariable("Keyword") String keyword){
        return jobService.search(keyword);

    }
}
