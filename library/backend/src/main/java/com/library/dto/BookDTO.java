package com.library.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookDTO {
    private Long id;
    private String title;
    private String author;
    private String isbn;
    private String description;
    private Integer totalCopies;
    private Integer availableCopies;
    private String category;
    private String publisher;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
