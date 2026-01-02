package com.nexustream.api.controller;

import com.nexustream.api.model.SystemEvent;
import com.nexustream.api.repository.EventRepository;
import org.springframework.transaction.annotation.Transactional;import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:4200")
public class EventController {
    private final EventRepository repository;
    public EventController(EventRepository repository) { this.repository = repository; }

    @GetMapping
    public List<SystemEvent> getAll() { 
        // Return only active (non-archived) events
        return repository.findByArchivedFalse(); 
    }

    @GetMapping("/archive")
    public Page<SystemEvent> getArchived(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String source
    ) {
        // Create pageable with sorting by archivedAt descending
        Pageable pageable = PageRequest.of(page, size, Sort.by("archivedAt").descending());
        
        // Return filtered or all archived events based on source parameter
        if (source != null && !source.trim().isEmpty()) {
            return repository.findByArchivedTrueAndSourceContainingIgnoreCase(source, pageable);
        }
        return repository.findByArchivedTrue(pageable);
    }

    @PostMapping
    public SystemEvent report(@RequestBody SystemEvent event) { return repository.save(event); }
    
    @DeleteMapping("/clear")
    @Transactional
    public Map<String, Object> clearAll() {
        // Soft delete: archive all active events instead of physically deleting
        int archivedCount = repository.archiveAllActiveEvents(LocalDateTime.now());
        return Map.of(
            "message", "Events archived successfully",
            "archivedCount", archivedCount,
            "timestamp", LocalDateTime.now()
        );
    }
}
