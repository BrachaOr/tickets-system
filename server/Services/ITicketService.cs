using TicketsApi.Dtos;
using TicketsApi.Models;

namespace TicketsApi.Services; 

/// <summary></summary>
public interface ITicketService
{
    Task<List<TicketDto>> GetAllAsync(TicketStatus? status, Urgency? urgency, string? search);
    Task<TicketDto> CreateAsync(CreateTicketDto dto);
    Task<TicketDto?> UpdateStatusAsync(int id, TicketStatus newStatus); 
    Task<bool> DeleteAsync(int id);  
}