#!/bin/bash

echo "Starting Jules software installation..."

# Total number of steps
total=50

for i in $(seq 1 $total); do
    # Calculate percentage
    percent=$((i * 100 / total))

    # Create the progress bar string
    bar=""
    for ((j=0; j<i; j++)); do
        bar="${bar}#"
    done
    for ((j=i; j<total; j++)); do
        bar="${bar}-"
    done

    # Print the progress bar
    printf "\rProgress: [%s] %d%%" "$bar" "$percent"

    # Simulate work
    sleep 0.05
done

echo ""
echo "Installation complete!"
