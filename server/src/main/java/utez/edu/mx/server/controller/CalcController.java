package utez.edu.mx.server.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/calc")
@CrossOrigin(origins = "*")
public class CalcController {
    @GetMapping("/suma")
    public Map<String, Object> suma(@RequestParam double num1, @RequestParam double num2) {
        Map<String, Object> resp = new HashMap<>();
        resp.put("num1", num1);
        resp.put("num2", num2);
        resp.put("operation", "suma");
        resp.put("result", num1 + num2);
        return resp;
    }

    @GetMapping("/resta")
    public Map<String, Object> resta(@RequestParam double num1, @RequestParam double num2) {
        Map<String, Object> resp = new HashMap<>();
        resp.put("num1", num1);
        resp.put("num2", num2);
        resp.put("operation", "resta");
        resp.put("result", num1 - num2);
        return resp;
    }

    @GetMapping("/multiplica")
    public Map<String, Object> multiplica(@RequestParam double num1, @RequestParam double num2) {
        Map<String, Object> resp = new HashMap<>();
        resp.put("num1", num1);
        resp.put("num2", num2);
        resp.put("operation", "multiplica");
        resp.put("result", num1 * num2);
        return resp;
    }

    @GetMapping("/divide")
    public Map<String, Object> divide(@RequestParam double num1, @RequestParam double num2) {
        Map<String, Object> resp = new HashMap<>();
        resp.put("num1", num1);
        resp.put("num2", num2);
        resp.put("operation", "divide");
        if (num2 == 0) {
            resp.put("result", "Error: división por cero");
        } else {
            resp.put("result", num1 / num2);
        }
        return resp;
        }

    }
