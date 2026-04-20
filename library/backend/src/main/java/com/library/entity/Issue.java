package com.library.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "issues")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Issue {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;
    
    @Column(nullable = false)
    private LocalDateTime issuedAt;
    
    private LocalDateTime dueDate;
    
    private LocalDateTime returnedAt;
    
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private IssueStatus status;
    
    @Column(columnDefinition = "TEXT")
    private String remarks;
    
    @PrePersist
    protected void onCreate() {
        issuedAt = LocalDateTime.now();
        dueDate = LocalDateTime.now().plusDays(14); // 14 days borrowing period
        if (status == null) {
            status = IssueStatus.ACTIVE;
        }
    }
    
    public enum IssueStatus {
        ACTIVE, RETURNED, OVERDUE
    }
}
