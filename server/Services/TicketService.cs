using Microsoft.EntityFrameworkCore;
using TicketsApi.Data;
using TicketsApi.Dtos;
using TicketsApi.Models;

namespace TicketsApi.Services;


public class TicketService : ITicketService
{
    private readonly AppDbContext _context;
    public TicketService(AppDbContext context) => _context = context;
    public async Task<List<TicketDto>> GetAllAsync(TicketStatus? status, Urgency? urgency, string? search)
    {
        IQueryable<Ticket> query = _context.Tickets.AsNoTracking();
        if(status.HasValue)
        query = query.Where(t => t.Status == status.Value);

        if(urgency.HasValue)
        query = query.Where(t => t.Urgency == urgency.Value);
        
        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(t => t.Title.Contains(search));

        return await query 
            .OrderByDescending(t => t.CreatedAt)   
            .Select(t => ToDto(t))
            .ToListAsync();                 
    }

    public async Task<TicketDto> CreateAsync(CreateTicketDto dto)
    {
        var ticket = new Ticket
        {
            Title = dto.Title.Trim(),
            Description = dto.Description.Trim(),
            Urgency = dto.Urgency,
            Status = TicketStatus.Open,
            CreatedAt = DateTime.UtcNow
        };

        _context.Tickets.Add(ticket);
        await _context.SaveChangesAsync();

        return ToDto(ticket);
    }
    public async Task<TicketDto?> UpdateStatusAsync(int id, TicketStatus newStatus)
    {
        var ticket = await _context.Tickets.FindAsync(id); 
        if (ticket is null) return null;

        ticket.Status = newStatus;          
        await _context.SaveChangesAsync(); 

        return ToDto(ticket);        
    }
    
    public async Task<bool> DeleteAsync(int id)
    {
        var ticket = await _context.Tickets.FindAsync(id); 
        if (ticket is null) return false;

        _context.Tickets.Remove(ticket);
        await _context.SaveChangesAsync();
        return true;

    }

    private static TicketDto ToDto(Ticket t) => new()
    {
        Id = t.Id,
        Title = t.Title,
        Description = t.Description,
        Urgency = t.Urgency,
        Status = t.Status,
        CreatedAt = t.CreatedAt
    };


} 


