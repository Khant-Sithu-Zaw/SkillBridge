package com.skillbridge.backend.common;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SampleController {
    @GetMapping("/api/hello")
    public String hello() {
        return "Hello! Spring Boot is working.";
    }
}
