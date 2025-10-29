function mostraconteudo(secao) {
    const conteudo = document.getElementById("conteudo");
    let titulo = "";
    let texto = "";
    switch (secao) {
        case "inicio":
            titulo = "Inicio";
            texto =
                "Você está na pagina inicial. Aqui apresentamos uma breve descrição do site.";
            break;
        case "sobre":
            titulo = "Sobre";
            texto =
                "Somos uma empresa dedicada a oferecer soluções inovadoras para nossos clientes.";
            break;
        case "servicos":
            titulo = "Serviços";
            texto =
                "Oferecemos uma variedade de serviços, incluindo desenvolvimento de software, consultoria e suporte técnico.";
            break;
        case "contato":
            titulo = "Contato";
            texto =
                "Entre em contato conosco através do telefone (11) 1234-5678 ou pelo e-mail contato@empresa.com.<br><br><br>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio quam error quas, porro veniam nostrum eveniet illo rem.<br><br><br>Incidunt amet odit non deserunt neque praesentium error exercitationem laboriosam repudiandae corporis?<br><br><br>Entre em contato conosco através do telefone (11) 1234-5678 ou pelo e-mail contato@empresa.com.<br><br><br>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio quam error quas, porro veniam nostrum eveniet illo rem.<br><br><br>Incidunt amet odit non deserunt neque praesentium error exercitationem<br>Entre em contato conosco através do telefone (11) 1234-5678 ou pelo e-mail contato@empresa.com.<br><br><br>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio quam error quas, porro veniam nostrum eveniet illo rem.<br><br><br>Incidunt amet odit non deserunt neque praesentium error exercitationem laboriosam repudiandae corporis?<br><br><br>Entre em contato conosco através do telefone (11) 1234-5678 ou pelo e-mail contato@empresa.com.<br><br><br>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio quam error quas, porro veniam nostrum eveniet illo rem.<br><br><br>Incidunt amet odit non deserunt neque praesentium error exercitationem<br>Entre em contato conosco através do telefone (11) 1234-5678 ou pelo e-mail contato@empresa.com.";
            break;
    }
    document.getElementById("titulo").innerHTML = titulo;
    document.getElementById("titulo").innerHTML = texto;
}