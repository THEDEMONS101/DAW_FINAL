package pe.edu.uncp.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.uncp.backend.model.Admin;
import java.util.Optional;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    Optional<Admin> findByUsername(String username);
    boolean existsByUsername(String username);
}
