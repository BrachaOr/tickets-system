using System.ComponentModel.DataAnnotations;
using TicketsApi.Models;

namespace TicketsApi.Dtos;

public class CreateTicketDto
{
    [Required(ErrorMessage = "הכותרת היא שדה חובה")]
    [StringLength(200, ErrorMessage = "הכותרת יכולה להכיל עד 200 תווים")]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "תיאור הבעיה הוא שדה חובה")]
    [StringLength(2000, ErrorMessage = "התיאור יכול להכיל עד 2000 תווים")]
    public string Description { get; set; } = string.Empty;

    public Urgency Urgency { get; set; } = Urgency.Medium;
}

public class UpdateStatusDto
{
    public TicketStatus Status { get; set; }
}

public class TicketDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public Urgency Urgency { get; set; }
    public TicketStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
}