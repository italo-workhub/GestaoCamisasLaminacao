package br.com.camisalaminacao.model;

import jakarta.persistence.*;

@Entity
public class Camisa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "largura_camisa", nullable = false)
    private double largura;

    @Column(name = "diametro_camisa", nullable = false)
    private double diametro;

    @Column(name = "endereco_camisa", nullable = false)
    private String endereco;

    @Column(name = "estado_camisa")
    private String estado;

    public Camisa(double largura, double diametro, String endereco, String estado) {
        this.largura = largura;
        this.diametro = diametro;
        this.endereco = endereco;
        this.estado = estado;
    }

    public Camisa() {

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }

    public double getDiametro() {
        return diametro;
    }

    public void setDiametro(double diametro) {
        this.diametro = diametro;
    }

    public double getLargura() {
        return largura;
    }

    public void setLargura(double largura) {
        this.largura = largura;
    }

    @Override
    public String toString() {
        return "Camisa{" +
                "id=" + id +
                ", largura=" + largura +
                ", diametro=" + diametro +
                ", endereco='" + endereco + '\'' +
                ", estado='" + estado + '\'' +
                '}';
    }
}
