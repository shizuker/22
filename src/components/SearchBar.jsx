const SearchBar = ({ searchTerm, onSearchChange, isLoading }) => {
  return (
    <div style={{ marginBottom: '24px', textAlign: 'center' }}>
      <input
        type="text"
        placeholder="🔍 Search character by name..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          width: '80%',
          maxWidth: '500px',
          padding: '14px 20px',
          fontSize: '16px',
          borderRadius: '40px',
          border: '2px solid #e0e0e0',
          outline: 'none'
        }}
      />
      {isLoading && <p style={{ marginTop: '12px' }}>Loading characters...</p>}
    </div>
  );
};

export default SearchBar;