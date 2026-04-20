package com.gym.management.service;

import com.gym.management.entity.Plan;
import com.gym.management.repository.PlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlanService {

    @Autowired
    private PlanRepository planRepository;

    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }

    public Plan getPlanById(Long id) {
        return planRepository.findById(id).orElse(null);
    }

    public Plan createPlan(Plan plan) {
        return planRepository.save(plan);
    }

    public Plan updatePlan(Long id, Plan planDetails) {
        Plan plan = planRepository.findById(id).orElse(null);
        if (plan != null) {
            plan.setName(planDetails.getName());
            plan.setDescription(planDetails.getDescription());
            plan.setDurationMonths(planDetails.getDurationMonths());
            plan.setPrice(planDetails.getPrice());
            return planRepository.save(plan);
        }
        return null;
    }

    public void deletePlan(Long id) {
        planRepository.deleteById(id);
    }
}
