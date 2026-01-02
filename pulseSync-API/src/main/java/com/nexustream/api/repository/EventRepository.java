package com.nexustream.api.repository;

import com.nexustream.api.model.SystemEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<SystemEvent, Long> {
    // Find only active (non-archived) events
    List<SystemEvent> findByArchivedFalse();
    
    // Find only archived events, ordered by most recently archived first
    List<SystemEvent> findByArchivedTrueOrderByArchivedAtDesc();
    
    // Find archived events with pagination
    Page<SystemEvent> findByArchivedTrue(Pageable pageable);
    
    // Find archived events filtered by source with pagination
    Page<SystemEvent> findByArchivedTrueAndSourceContainingIgnoreCase(String source, Pageable pageable);
    
    // Bulk archive all active events (soft delete)
    @Modifying
    @Query("UPDATE SystemEvent e SET e.archived = true, e.archivedAt = :archivedAt WHERE e.archived = false")
    int archiveAllActiveEvents(LocalDateTime archivedAt);
}
