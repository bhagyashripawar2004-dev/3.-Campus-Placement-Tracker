package com.tracker.placement.controller;

import com.tracker.placement.model.JobApplication;
import com.tracker.placement.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:3000")
public class ApplicationController {

    @Autowired
    private ApplicationRepository repo;

    @GetMapping
    public List<JobApplication> getAllApplications() {
        return repo.findAll();
    }

    @PostMapping
    public ResponseEntity<?> addApplication(@RequestBody JobApplication app) {
        if (app.getCompanyName() == null || app.getCompanyName().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Company name cannot be empty.");
        }
        if (app.getJobRole() == null || app.getJobRole().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Job role is required.");
        }
        JobApplication saved = repo.save(app);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody String newStatus) {
        Optional<JobApplication> existing = repo.findById(id);
        if (existing.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Application not found");
        }
        JobApplication app = existing.get();
        app.setStatus(newStatus.replace("\"", "").trim());
        return ResponseEntity.ok(repo.save(app));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
