package pe.edu.uncp.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "estudiantes")
public class Estudiante {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Column(unique = true, nullable = false)
    private String codigo;

    @NotBlank @Size(min = 8, max = 8) @Column(unique = true, nullable = false, length = 8)
    private String dni;

    @NotBlank private String nombres;
    @NotBlank private String apellidos;

    @Email @NotBlank
    private String correo;

    @NotBlank
    private String carreraProfesional;

    public Estudiante() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public String getDni() { return dni; }
    public void setDni(String dni) { this.dni = dni; }
    public String getNombres() { return nombres; }
    public void setNombres(String nombres) { this.nombres = nombres; }
    public String getApellidos() { return apellidos; }
    public void setApellidos(String apellidos) { this.apellidos = apellidos; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getCarreraProfesional() { return carreraProfesional; }
    public void setCarreraProfesional(String c) { this.carreraProfesional = c; }
}
