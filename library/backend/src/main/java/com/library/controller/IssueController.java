package com.library.controller;

import com.library.dto.ApiResponse;
import com.library.dto.IssueDTO;
import com.library.service.IssueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/issues")
@CrossOrigin(origins = "http://localhost:3000")
public class IssueController {
    
    @Autowired
    private IssueService issueService;
    
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllIssues() {
        try {
            List<IssueDTO> issues = issueService.getAllIssues();
            return ResponseEntity.ok(new ApiResponse(true, "Issues retrieved successfully", issues));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse(false, "Error retrieving issues: " + e.getMessage()));
        }
    }
    
    @GetMapping("/active")
    public ResponseEntity<?> getActiveIssues() {
        try {
            List<IssueDTO> issues = issueService.getActiveIssues();
            return ResponseEntity.ok(new ApiResponse(true, "Active issues retrieved successfully", issues));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse(false, "Error retrieving active issues: " + e.getMessage()));
        }
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserIssues(@PathVariable Long userId) {
        try {
            List<IssueDTO> issues = issueService.getUserIssues(userId);
            return ResponseEntity.ok(new ApiResponse(true, "User issues retrieved successfully", issues));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "User not found"));
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getIssueById(@PathVariable Long id) {
        try {
            IssueDTO issue = issueService.getIssueById(id);
            return ResponseEntity.ok(new ApiResponse(true, "Issue retrieved successfully", issue));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "Issue record not found"));
        }
    }
    
    @PostMapping("/issue")
    public ResponseEntity<?> issueBook(@RequestParam Long userId, @RequestParam Long bookId) {
        try {
            IssueDTO issue = issueService.issueBook(userId, bookId);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new ApiResponse(true, "Book issued successfully", issue));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, "Error issuing book: " + e.getMessage()));
        }
    }
    
    @PostMapping("/return/{issueId}")
    public ResponseEntity<?> returnBook(@PathVariable Long issueId) {
        try {
            IssueDTO issue = issueService.returnBook(issueId);
            return ResponseEntity.ok(new ApiResponse(true, "Book returned successfully", issue));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse(false, "Error returning book: " + e.getMessage()));
        }
    }
}
