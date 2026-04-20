package com.library.repository;

import com.library.entity.Issue;
import com.library.entity.User;
import com.library.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface IssueRepository extends JpaRepository<Issue, Long> {
    List<Issue> findByUser(User user);
    List<Issue> findByBook(Book book);
    List<Issue> findByStatus(Issue.IssueStatus status);
    Optional<Issue> findByUserAndBookAndStatus(User user, Book book, Issue.IssueStatus status);
}
