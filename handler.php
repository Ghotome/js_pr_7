<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['search'])) {
    $search = $_POST['search'];
    
    // Escape input for safety
    $search = $connectionDB->real_escape_string($search);
    
    if (strlen(trim($search)) === 0) {
        echo '';
        exit;
    }
    
    // Query the database
    $query = "SELECT country FROM tours WHERE country LIKE '%$search%' LIMIT 5";
    $result = $connectionDB->query($query);
    
    if ($result && $result->num_rows > 0) {
        echo '<ul class="search-results">';
        
        while ($row = $result->fetch_assoc()) {
            $country = htmlspecialchars($row['country']);
            echo '<li><a href="#" onclick="fill(\'' . $country . '\'); return false;">' . $country . '</a></li>';
        }
        
        echo '</ul>';
    } else {
        echo '<ul class="search-results"><li class="no-results">Результатів не знайдено</li></ul>';
    }
}

$connectionDB->close();
?>
