interface ContactEmailTemplateProps {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export function ContactEmailTemplate({ name, email, phone, subject, message }: ContactEmailTemplateProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <div
        style={{
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          padding: "30px",
          border: "1px solid #e9ecef",
        }}
      >
        <h1 style={{ color: "#212529", fontSize: "24px", marginBottom: "20px" }}>Nouveau Message de Contact</h1>

        <div style={{ backgroundColor: "white", borderRadius: "6px", padding: "20px", marginBottom: "20px" }}>
          <div style={{ marginBottom: "15px" }}>
            <strong style={{ color: "#495057" }}>Nom:</strong>
            <p style={{ margin: "5px 0", color: "#212529" }}>{name}</p>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <strong style={{ color: "#495057" }}>Email:</strong>
            <p style={{ margin: "5px 0", color: "#212529" }}>
              <a href={`mailto:${email}`} style={{ color: "#0066cc", textDecoration: "none" }}>
                {email}
              </a>
            </p>
          </div>

          {phone && (
            <div style={{ marginBottom: "15px" }}>
              <strong style={{ color: "#495057" }}>Téléphone:</strong>
              <p style={{ margin: "5px 0", color: "#212529" }}>{phone}</p>
            </div>
          )}

          <div style={{ marginBottom: "15px" }}>
            <strong style={{ color: "#495057" }}>Sujet:</strong>
            <p style={{ margin: "5px 0", color: "#212529" }}>{subject}</p>
          </div>

          <div>
            <strong style={{ color: "#495057" }}>Message:</strong>
            <p style={{ margin: "5px 0", color: "#212529", whiteSpace: "pre-wrap" }}>{message}</p>
          </div>
        </div>

        <div style={{ fontSize: "12px", color: "#6c757d", textAlign: "center" }}>
          <p>Ce message a été envoyé depuis le formulaire de contact du site Cabinet Dentaire</p>
        </div>
      </div>
    </div>
  )
}
