package pe.edu.uncp.backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import pe.edu.uncp.backend.model.Admin;
import pe.edu.uncp.backend.repository.AdminRepository;

/** Crea el administrador inicial (admin / admin123) si la tabla admins está vacía. */
@Component
public class DataInitializer implements CommandLineRunner {
    private final AdminRepository admins;
    private final PasswordEncoder encoder;

    public DataInitializer(AdminRepository admins, PasswordEncoder encoder) {
        this.admins = admins;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        if (admins.count() == 0) {
            Admin a = new Admin();
            a.setUsername("admin");
            a.setPassword(encoder.encode("admin123"));
            admins.save(a);
            System.out.println(">>> Administrador inicial creado: admin / admin123");
        }
    }
}
