package com.library.service;

import com.library.dto.IssueDTO;
import com.library.entity.Book;
import com.library.entity.Issue;
import com.library.entity.User;
import com.library.repository.BookRepository;
import com.library.repository.IssueRepository;
import com.library.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class IssueService {
    
    @Autowired
    private IssueRepository issueRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private BookRepository bookRepository;
    
    public List<IssueDTO> getAllIssues() {
        return issueRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<IssueDTO> getUserIssues(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return issueRepository.findByUser(user).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<IssueDTO> getActiveIssues() {
        return issueRepository.findByStatus(Issue.IssueStatus.ACTIVE).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public IssueDTO issueBook(Long userId, Long bookId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));
        
        if (book.getAvailableCopies() <= 0) {
            throw new RuntimeException("Book is not available");
        }
        
        Issue issue = new Issue();
        issue.setUser(user);
        issue.setBook(book);
        issue.setStatus(Issue.IssueStatus.ACTIVE);
        
        Issue savedIssue = issueRepository.save(issue);
        
        // Update available copies
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);
        
        return convertToDTO(savedIssue);
    }
    
    public IssueDTO returnBook(Long issueId) {
        Issue issue = issueRepository.findById(issueId)
                .orElseThrow(() -> new RuntimeException("Issue record not found"));
        
        if (!issue.getStatus().equals(Issue.IssueStatus.ACTIVE)) {
            throw new RuntimeException("This book has already been returned");
        }
        
        issue.setStatus(Issue.IssueStatus.RETURNED);
        issue.setReturnedAt(java.time.LocalDateTime.now());
        
        Issue savedIssue = issueRepository.save(issue);
        
        // Update available copies
        Book book = issue.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);
        
        return convertToDTO(savedIssue);
    }
    
    public IssueDTO getIssueById(Long id) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue record not found"));
        return convertToDTO(issue);
    }
    
    public IssueDTO convertToDTO(Issue issue) {
        IssueDTO dto = new IssueDTO();
        dto.setId(issue.getId());
        dto.setUserId(issue.getUser().getId());
        dto.setUserName(issue.getUser().getName());
        dto.setBookId(issue.getBook().getId());
        dto.setBookTitle(issue.getBook().getTitle());
        dto.setIssuedAt(issue.getIssuedAt());
        dto.setDueDate(issue.getDueDate());
        dto.setReturnedAt(issue.getReturnedAt());
        dto.setStatus(issue.getStatus().toString());
        dto.setRemarks(issue.getRemarks());
        return dto;
    }
}
