package com.dcode.game;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/validate")
@CrossOrigin(origins = "*")
public class ValidationController {

    @PostMapping("/phase1")
    public ResponseEntity<Map<String, Object>> validatePhase1(@RequestBody Map<String, String> payload) {
        int chamber = Integer.parseInt(payload.getOrDefault("chamber", "0"));
        String answer = payload.getOrDefault("answer", "").toLowerCase();
        
        boolean isValid = false;
        String message = "Incorrect answer.";
        
        switch (chamber) {
            case 1:
                isValid = answer.contains("caesar") && answer.contains("rubicon");
                message = isValid ? "Success" : "Historical records reject this answer. Check your sources.";
                break;
            case 2:
                isValid = answer.contains("walsingham") || answer.contains("sir francis");
                message = isValid ? "Success" : "Incorrect. The Queen's life remains in the balance.";
                break;
            case 3:
                isValid = answer.contains("bombe");
                message = isValid ? "Success" : "Machine not recognized. The naval signals remain encrypted.";
                break;
            case 4:
                isValid = (answer.contains("rivest") && answer.contains("shamir") && answer.contains("adleman")) || answer.contains("rsa");
                message = isValid ? "Success" : "System rejected. Insufficient historical clearance.";
                break;
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("valid", isValid);
        response.put("message", message);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/phase2")
    public ResponseEntity<Map<String, Object>> validatePhase2(@RequestBody Map<String, String> payload) {
        int chamber = Integer.parseInt(payload.getOrDefault("chamber", "0"));
        String answer = payload.getOrDefault("answer", "").toUpperCase().replaceAll("[^A-Z0-9\\s]", "").trim();
        
        boolean isValid = false;
        String message = "Decryption failed.";
        
        switch (chamber) {
            case 1:
                isValid = answer.equals("THE DIE IS CAST");
                message = isValid ? "Success" : "Invalid passcode. The gate remains locked.";
                break;
            case 2:
                isValid = answer.replaceAll("\\s", "").equals("SCOTTISHQUEEN");
                message = isValid ? "Success" : "Decryption failed. The vault remains sealed.";
                break;
            case 3:
                isValid = answer.equals("YOU WON") || answer.equals("YOULOST") || answer.equals("YOU LOST") || answer.equals("YOUWON");
                message = isValid ? "Success" : "Coordinates invalid. The bunker doors are locked.";
                break;
            case 4:
                isValid = answer.equals("2");
                message = isValid ? "Success" : "Signature verification failed. Access denied.";
                break;
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("valid", isValid);
        response.put("message", message);
        return ResponseEntity.ok(response);
    }
}
