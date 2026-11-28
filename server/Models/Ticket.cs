namespace TicketsApi.Models;

///<summary></summary> 
public enum Urgency
{
    Low,
    Medium,
    High
}

///<summary></summary> 
public enum TicketStatus
{
    Open,
    InProgress,
    Closed
}

///<summary></summary> 
public class Ticket
{
   public int Id { get; set; } 
   public string Title { get; set; } = string.Empty;
   public string Description { get; set; } = string.Empty; 
   public Urgency Urgency { get; set; } = Urgency.Medium;
   public TicketStatus Status { get; set; } = TicketStatus.Open;
   public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}