package com.nexustream.api.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class SystemEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String source; // e.g., "Database", "Auth-Service"
    private String status; // e.g., "STABLE", "CRITICAL"
    private String description;
    private LocalDateTime timestamp = LocalDateTime.now();
    
    // Soft-delete fields for archiving
    @Column(nullable = false)
    private Boolean archived = false;
    private LocalDateTime archivedAt;

    // Default Constructor, Getters/Setters
    public SystemEvent() {}
    public Long getId() { return id; }
    public String getSource() { return source; }
    public void setSource(String s) { this.source = s; }
    public String getStatus() { return status; }
    public void setStatus(String s) { this.status = s; }
    public String getDescription() { return description; }
    public void setDescription(String d) { this.description = d; }
    public Boolean getArchived() { return archived; }
    public void setArchived(Boolean archived) { this.archived = archived; }
    public LocalDateTime getArchivedAt() { return archivedAt; }
    public void setArchivedAt(LocalDateTime archivedAt) { this.archivedAt = archivedAt; }
}
