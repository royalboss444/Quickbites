package com.abhishek.quickbite_backend.config;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    private static final Logger log =
            LoggerFactory.getLogger(LoggingAspect.class);

    // Har Controller method ke liye
    @Around("execution(* com.abhishek.quickbite_backend.controller..*(..))")
    public Object logController(
            ProceedingJoinPoint joinPoint) throws Throwable {

        String methodName = joinPoint.getSignature()
                .getName();
        String className = joinPoint.getSignature()
                .getDeclaringTypeName();

        log.info("➡️  API Call: {}.{}()",
                className, methodName);

        long startTime = System.currentTimeMillis();

        Object result = joinPoint.proceed();

        long timeTaken = System.currentTimeMillis()
                - startTime;

        log.info("✅ Completed: {}.{}() | Time: {}ms",
                className, methodName, timeTaken);

        return result;
    }

    // Service mein exception aaye toh log karo
    @AfterThrowing(
            pointcut = "execution(* com.abhishek.quickbite_backend.service..*(..))",
            throwing = "ex"
    )
    public void logException(JoinPoint joinPoint,
                             Exception ex) {
        log.error("❌ Exception in {}.{}() : {}",
                joinPoint.getSignature()
                        .getDeclaringTypeName(),
                joinPoint.getSignature().getName(),
                ex.getMessage());
    }
}